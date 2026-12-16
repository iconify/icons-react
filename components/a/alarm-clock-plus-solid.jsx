import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/u/u3h_mbbxq.css';
import '../../css/b/bwvqb54kv.css';
import '../../css/x/xwl99nmkv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="u3h_mbbxq"/><path class="bwvqb54kv wm-a"/><path class="wm-s xwl99nmkv"/></g>`,
		"fallback": "withicons:alarm-clock-plus-solid",
	});
}

export default Component;
