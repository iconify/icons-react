import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/phhfobc9h.css';
import '../../css/b/b3tsu2bvf.css';
import '../../css/a/aiilspbes.css';
import '../../css/h/h4qblgqkd.css';
import '../../css/a/ao197_bge.css';
import '../../css/w/w9v8kz5la.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="phhfobc9h"/><path class="b3tsu2bvf wm-s"/><path class="aiilspbes wm-shine"/><path class="h4qblgqkd wm-k"/><path class="ao197_bge wm-a"/><path class="w9v8kz5la wm-s"/><path class="jgtis7b9v wm-deco"/></g>`,
		"fallback": "withicons-kawaii:paint-bucket",
	});
}

export default Component;
