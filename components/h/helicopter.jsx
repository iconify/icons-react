import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/oa271hoes.css';
import '../../css/q/qtwcg3lly.css';
import '../../css/t/tv6d2iboa.css';
import '../../css/c/cqr0w-aei.css';
import '../../css/p/pe5ta8e1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="oa271hoes"/><path class="qtwcg3lly"/><path class="tv6d2iboa wm-shine"/><path class="cqr0w-aei wm-k"/><path class="pe5ta8e1j wm-a"/></g>`,
		"fallback": "withicons-kawaii:helicopter",
	});
}

export default Component;
