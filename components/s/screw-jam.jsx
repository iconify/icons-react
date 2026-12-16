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
		"content": `<style>.ebu6rsbih {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.112 41.458c-1.11.004-2.406-.221-3.68-.639c-1.321-.434-2.538-1.048-3.44-1.739c.113 2.014 1.58 3.645 3.496 3.89c1.37.173 2.736-.397 3.624-1.512");
}

.g2i1p1xpv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.858 39.41c-1.785.407-3.996.192-6.089-.591c-1.849-.691-3.462-1.773-4.525-3.033c-.366.196-.605.455-.706.763c-.434 1.328 1.757 3.238 4.895 4.268s6.035.789 6.473-.537c.086-.263.07-.556-.047-.87Zm2.704-3.604c-2.004.616-4.814.353-7.515-.703c-1.918-.749-3.632-1.84-4.844-3.085c-.281.209-.469.458-.555.739c-.468 1.517 2.04 3.602 5.603 4.66c3.564 1.057 6.836.685 7.31-.831q.113-.363 0-.78Zm2.34-4.006c-2.009.698-4.92.458-7.72-.636c-1.975-.772-3.732-1.907-4.947-3.196c-.377.257-.628.57-.74.922c-.528 1.656 2.038 3.821 5.73 4.837s7.115.497 7.643-1.159v-.001q.115-.363.034-.768m2.663-4.692c-2.006.795-5.03.584-7.943-.555c-1.985-.777-3.748-1.92-4.964-3.216c-.487.32-.814.71-.963 1.151c-.621 1.844 1.964 4.115 5.774 5.072c3.81.958 7.405.24 8.027-1.604q.136-.406.069-.848");
}

.iddg7gebf {
  cx: 28.893px;
  cy: 13.884px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 7.433px;
  ry: 14.75px;
}

.o84t9cb1v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.117 6c5.454 1.218 7.675 4.641 7.675 4.641c2.254-.134 4.633.794 7.018 1.767c-1.159 2.188-2.557 1.996-3.864 2.702c1.08 1.643 2.274 3.232 2.226 5.404c-4.489-.54-5.954-3.19-7.964-5.218c-3.171-.313-6.325-.732-9.285-2.337c1.385-2.207 3.663-2.132 5.854-2.282C23.748 9.22 23.16 7.668 23.117 6m-6.275 14.113c1.112 2.944-1.183 3.223-1.183 3.223");
}

.vdc3wbcxu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.637 23.994c-2.572 4.742-10.105 5.632-19.516.529c-9.41-5.104-12.773-11.902-10.202-16.645c2.572-4.742 10.104-5.632 19.515-.529c9.411 5.104 12.774 11.902 10.203 16.645");
}
</style><path class="ebu6rsbih"/><path class="g2i1p1xpv"/><path class="vdc3wbcxu"/><ellipse transform="rotate(-61.529 28.893 13.884)" class="iddg7gebf"/><path class="o84t9cb1v"/>`,
		"fallback": "arcticons:screw-jam",
	});
}

export default Component;
