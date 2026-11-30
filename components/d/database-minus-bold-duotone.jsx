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
		"content": `<style>.b1b0_lbhu {
  fill: currentColor;
  d: path("M20.001 19.5C20.4151 19.5001 20.751 19.8359 20.751 20.25C20.751 20.6641 20.4151 20.9999 20.001 21H15.8008C15.3866 21 15.0508 20.6642 15.0508 20.25C15.0508 19.8358 15.3866 19.5 15.8008 19.5H20.001Z");
}

.ios08bb7p {
  fill: currentColor;
  d: path("M12 2C16.4183 2 20 3.79086 20 6C20 8.20914 16.4183 10 12 10C7.58172 10 4 8.20914 4 6C4 3.79086 7.58172 2 12 2Z");
}

.yitwe4b2k {
  fill: currentColor;
  d: path("M20 17.9502H15.7998C14.5295 17.9502 13.5 18.9797 13.5 20.25C13.5 20.8732 13.7489 21.4374 14.1514 21.8516C13.4667 21.9469 12.7454 22 12 22C7.58172 22 4 20.2091 4 18V6C4 8.20914 7.58172 10 12 10C16.4183 10 20 8.20914 20 6V17.9502Z");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><path class="yitwe4b2k"/><path class="b1b0_lbhu"/><path class="ios08bb7p"/>`,
		"fallback": "solar:database-minus-bold-duotone",
	});
}

export default Component;
