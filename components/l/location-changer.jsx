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
		"content": `<style>.gj5_jxbkx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 4.5c-7.234 0-13.1 5.864-13.1 13.1v.001c0 10.253 10.001 22.591 12.622 25.622a.81.81 0 0 0 1.14.08l.08-.08C27.326 40.18 37.1 27.854 37.1 17.6c0-7.235-5.865-13.1-13.1-13.1m0 20.133a7.92 7.92 0 1 1 7.92-7.92v.02a7.92 7.92 0 0 1-7.92 7.9m3.677-7.437q.031-.24.034-.483q-.003-.242-.034-.483l1.045-.818a.24.24 0 0 0 .06-.317l-.99-1.716a.24.24 0 0 0-.301-.106l-1.234.497a3.8 3.8 0 0 0-.835-.483l-.186-1.31a.24.24 0 0 0-.241-.208H23.01a.24.24 0 0 0-.241.207l-.186 1.311a3.7 3.7 0 0 0-.835.483l-1.239-.497a.24.24 0 0 0-.302.106l-.99 1.717a.24.24 0 0 0 .06.316l1.044.818q-.031.24-.034.483q.002.243.034.483l-1.043.818a.24.24 0 0 0-.06.317l.99 1.716a.24.24 0 0 0 .301.106l1.234-.497q.386.295.835.483l.186 1.31c.017.12.12.21.241.209h1.98a.24.24 0 0 0 .241-.208l.186-1.311a3.7 3.7 0 0 0 .836-.483l1.233.497c.113.046.243 0 .302-.106l.99-1.716a.24.24 0 0 0-.06-.317z");
}
</style><path class="gj5_jxbkx"/>`,
		"fallback": "arcticons:location-changer",
	});
}

export default Component;
