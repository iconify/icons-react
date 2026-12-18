import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zirun2l6k.css';
import '../../css/y/yas3cjbhw.css';
import '../../css/k/ky97xbx_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zirun2l6k"/><path class="yas3cjbhw"/><path class="ky97xbx_w"/>`,
		"fallback": "pikaicons:tv-duo-solid",
	});
}

export default Component;
