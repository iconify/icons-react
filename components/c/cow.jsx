import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pyuzrz26e.css';
import '../../css/o/o2wwkpb7j.css';
import '../../css/y/ykfnksvts.css';
import '../../css/a/arze1acmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="pyuzrz26e"/><path class="o2wwkpb7j wm-shine"/><path class="wm-k ykfnksvts"/><path class="arze1acmj wm-a"/></g>`,
		"fallback": "withicons-kawaii:cow",
	});
}

export default Component;
