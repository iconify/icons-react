import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.tr6bt7bfg {
  fill: currentColor;
  d: path("M11.5 7a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9M4.586 2a1.5 1.5 0 0 1 1.06.44L7.207 4H10.5c.777 0 1.532.38 1.998 1c.258.343.43.754.482 1.202a5.5 5.5 0 0 0-1.061-.185a1.5 1.5 0 0 0-.436-.648l-.048-.04A1.5 1.5 0 0 0 10.5 5H7a.5.5 0 0 1-.354-.145L4.94 3.146A.5.5 0 0 0 4.586 3H3.5A1.5 1.5 0 0 0 2 4.5v4.6l.924-1.6A3 3 0 0 1 5.52 6h5.98c-1.177 0-2.266.37-3.16 1H5.52a2 2 0 0 0-1.73 1l-1.585 2.745a1.5 1.5 0 0 0 1.299 2.25h2.703q.15.526.395 1.005H3.5A2.5 2.5 0 0 1 1 11.5v-7A2.5 2.5 0 0 1 3.5 2zm7.268 7.146a.5.5 0 1 0-.707.708L12.293 11H9.5a.5.5 0 0 0 0 1h2.793l-1.146 1.146a.5.5 0 1 0 .707.707l2-2a.5.5 0 0 0 0-.707z");
}
</style><path class="tr6bt7bfg"/>`,
		"fallback": "fluent:folder-open-arrow-right-16-regular",
	});
}

export default Component;
