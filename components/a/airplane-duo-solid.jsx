import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yyz697bhk.css';
import '../../css/q/q11021bio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="yyz697bhk"/><path clip-rule="evenodd" class="q11021bio"/>`,
		"fallback": "pikaicons:airplane-duo-solid",
	});
}

export default Component;
