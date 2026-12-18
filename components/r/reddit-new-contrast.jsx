import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/w/wroxl0bch.css';
import '../../css/x/xue88rbpl.css';
import '../../css/m/mlmp5cb5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="wroxl0bch"/><path class="xue88rbpl"/></g><path class="mlmp5cb5d"/>`,
		"fallback": "pikaicons:reddit-new-contrast",
	});
}

export default Component;
