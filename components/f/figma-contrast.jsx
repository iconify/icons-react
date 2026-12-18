import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/u/uiu8dk52t.css';
import '../../css/s/sahl0-kxx.css';
import '../../css/j/jdtleccbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="uiu8dk52t"/><path class="sahl0-kxx"/></g><path class="jdtleccbx"/>`,
		"fallback": "pikaicons:figma-contrast",
	});
}

export default Component;
