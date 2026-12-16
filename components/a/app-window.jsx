import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dpndwwtgs.css';
import '../../css/a/a0ksssz5q.css';
import '../../css/z/zt4h-cbjt.css';
import '../../css/u/unsme-msm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="dpndwwtgs"/><path class="a0ksssz5q wm-shine"/><path class="wm-k zt4h-cbjt"/><path class="unsme-msm wm-a"/></g>`,
		"fallback": "withicons-kawaii:app-window",
	});
}

export default Component;
