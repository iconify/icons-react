import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hw2k2bplc.css';
import '../../css/l/l5wjrq8uc.css';
import '../../css/h/htlo1syct.css';
import '../../css/p/p--ddabxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hw2k2bplc wm-k"/><path class="l5wjrq8uc wm-a"/><path class="htlo1syct wm-a"/><path class="p--ddabxi wm-a"/>`,
		"fallback": "withicons-bauhaus:mehndi-hand",
	});
}

export default Component;
