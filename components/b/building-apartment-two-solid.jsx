import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mwb_u4bfd.css';
import '../../css/x/xwxc-7vwv.css';
import '../../css/k/k3zs7gbfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mwb_u4bfd"/><path class="xwxc-7vwv"/><path clip-rule="evenodd" class="k3zs7gbfb"/>`,
		"fallback": "pikaicons:building-apartment-two-solid",
	});
}

export default Component;
