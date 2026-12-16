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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.f5p6_gb-r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.645 19.817a.49.49 0 0 1-.406-.324c-.962-2.938 1.577-6.635 5.829-8.39c3.94-1.625 8.014-1.031 9.696 1.262c.243.332-.028.791-.439.775c-7.233-.279-5.204 7.887-14.68 6.677");
}

.hoc_o65sq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.501 31.547v-.008m.28 3.98c.086.179.195.35.312.514c.117.155.32.218.506.179q.304-.069.584-.148a7.6 7.6 0 0 0 1.674-.685l.234-.14q.083-.049.164-.11q.14-.083.257-.179q.14-.105.257-.21c.124-.101.233-.21.35-.327q.057-.06.101-.11c.055-.061.11-.124.156-.178c.709-.833 1.121-1.822 1.526-2.827c.14-.35.28-.7.429-1.06c.062-.14.116-.28.186-.42q.096-.21.203-.42a7 7 0 0 1 .467-.818a7 7 0 0 1 .343-.49c0-.008.008-.016.008-.016a7 7 0 0 1 .576-.646a5.4 5.4 0 0 1 .6-.522a7 7 0 0 1 .467-.335c.124-.078.257-.156.39-.234c.319-.186.669-.35 1.058-.506a11.6 11.6 0 0 1 1.768-.553a.501.501 0 0 0 .164-.903c-2.329-1.589-6.332-.872-9.54 1.877a12.2 12.2 0 0 0-2.22 2.484");
}

.rpdcs7b2e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.137 33.657c.1.156.108.363.01.52c-1.65 2.614-6.117 3.016-10.18.859c-3.765-2-5.904-5.516-5.21-8.274c.1-.4.627-.484.877-.157c4.397 5.75 9.394-1.019 14.503 7.052m-7.829-13.769c8.961.773 6.852-7.455 14.622-6.706a.49.49 0 0 1 .42.326c.954 2.936-1.585 6.628-5.832 8.38c-3.901 1.61-7.933 1.043-9.645-1.194a.498.498 0 0 1 .435-.806");
}

.tkmw5ibhq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.048 25.137a.49.49 0 0 1 .488.182c1.83 2.49.572 6.795-2.92 9.789c-3.237 2.774-7.293 3.48-9.606 1.827c-.335-.24-.22-.76.175-.873c6.96-1.993 2.484-9.117 11.863-10.925M24.77 33.101c-5.12-7.396-10.112-.525-14.49-6.988a.49.49 0 0 1-.017-.532c1.654-2.607 6.117-3.005 10.175-.85c3.727 1.979 5.862 5.446 5.23 8.191a.498.498 0 0 1-.898.18");
}
</style><path class="hoc_o65sq"/><path class="tkmw5ibhq"/><path class="rpdcs7b2e"/><path class="f5p6_gb-r"/><circle class="cpk0fnbgt"/>`,
		"fallback": "arcticons:anomalous-coffee-machine-3",
	});
}

export default Component;
