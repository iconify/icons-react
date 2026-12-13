import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.rh3vqcbvf {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 1C18.0751 1 23 5.9249 23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1ZM20.043 16.043L17 13L13 16L9 12L4.3144 16.6856C5.8952 19.273 8.7459 21 12 21C15.5166 21 18.5622 18.9831 20.043 16.043ZM9 6C8.1716 6 7.5 6.6716 7.5 7.5C7.5 8.3284 8.1716 9 9 9C9.8284 9 10.5 8.3284 10.5 7.5C10.5 6.6716 9.8284 6 9 6Z");
}
</style><path clip-rule="evenodd" class="rh3vqcbvf"/>`,
		"fallback": "keyline-icons:circle-image-sharp-fill",
	});
}

export default Component;
