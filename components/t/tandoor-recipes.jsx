import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.hldus0g7v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.01 22.36c2.446 0 4.585-1.029 5.937-2.098a3.21 3.21 0 0 1 4.471.486c1.822 2.211 2.416 4.549 2.416 7.595c0 4.99-2.578 10.62-6.855 12.78c-1.839.923-3.75 1.369-5.97 1.369h-.008c-2.22 0-4.123-.437-5.97-1.369c-4.285-2.155-6.855-7.802-6.855-12.78c0-3.046 1.094-5.383 2.916-7.595c1.11-1.353 2.603-1.563 3.972-.486c1.36 1.069 3.499 2.098 5.945 2.098");
}

.k3hr42_qr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.08 6.269c-.296-.39.133-.911.55-.737c1.022.373 2.342.956 3.379 1.733c2.146 1.612 2.73 2.697 3.208 3.815a7.2 7.2 0 0 1 .526 3.629c-.34 2.722-2.56 4.982-5.71 4.982c-3.159 0-5.662-2.236-5.71-4.982c-.032-1.66.551-2.981 1.191-3.92c.162-.235.462-.332.721-.235a.62.62 0 0 1 .405.648c-.196 1.301-.515 3.835 2.171 3.815c2.475-.017 3.17-3.517-.729-8.748M20.74 35.78c-1.094-.267-.956-1.097-.956-2.041a.76.76 0 0 0-.567-.737c-1.15-.324-2-1.361-2-2.592c0-1.482 1.238-2.69 2.777-2.69a1.39 1.39 0 0 0 1.312-.922c.267-.77 1.037-1.644 2.681-1.644h.016c1.644 0 2.414.874 2.681 1.644c.195.558.721.923 1.312.923c1.531 0 2.778 1.207 2.778 2.689c0 1.223-.85 2.26-2 2.592a.77.77 0 0 0-.568.737c.072 1.06.038 1.621-.955 2.041zm-.44 2.04h7.42");
}

.knysycclz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M45.5 24c0 11.87-9.626 21.5-21.5 21.5S2.5 35.874 2.5 24S12.126 2.5 24 2.5S45.5 12.126 45.5 24");
}
</style><path class="knysycclz"/><path class="hldus0g7v"/><path class="k3hr42_qr"/>`,
		"fallback": "arcticons:tandoor-recipes",
	});
}

export default Component;
