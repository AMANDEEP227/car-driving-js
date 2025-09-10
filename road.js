class Road{
	constructor(x,width,laneCount=2){
		this.x=x;
		this.width=width;
		this.laneCount=laneCount;
		
		this.left=x-width/2;
		this.right=x+width/2;
		
		const infinity=10000000000;
		this.tp=-infinity;
		this.bottom=infinity;
	}
	
	draw(ctx){
		ctx.lineWidth=5;
		ctx.strokeStyle="white";
		
		for(let i=0;i<=this.laneCount;i++){
			const x=lerp(
			this.left,this.right,i/this.laneCount);
			
			if (i>0&&i<this.laneCount){
				ctx.setLineDash([20,20]);
			}else{
				ctx.setLineDash([]);
			}
			
			ctx.beginPath();
			ctx.moveTo(x,this.tp);
			ctx.lineTo(x,this.bottom);
			ctx.stroke();
		}
			
	}
}

function lerp(A,B,t){
	return A+(B-A)*t;
}
	
