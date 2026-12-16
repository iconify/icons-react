import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j9yl3cc4a.css';
import '../../css/w/w0jia7bjw.css';
import '../../css/a/ap3iftbym.css';
import '../../css/v/vqqd3w6vm.css';
import '../../css/c/cku75ywfn.css';
import '../../css/f/fyft8olgj.css';
import '../../css/m/mof7aibcu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="j9yl3cc4a"/><path class="w0jia7bjw"/><path class="ap3iftbym wm-shine"/><path class="vqqd3w6vm wm-k"/><path class="cku75ywfn wm-a"/><path class="fyft8olgj"/><path class="mof7aibcu"/></g>`,
		"fallback": "withicons-kawaii:bell",
	});
}

export default Component;
