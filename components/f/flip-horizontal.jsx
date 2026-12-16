import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yym57obiq.css';
import '../../css/d/d020g-8of.css';
import '../../css/f/f8drfr17q.css';
import '../../css/j/ju4d5mtfi.css';
import '../../css/o/ojl7t4j3i.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="yym57obiq"/><path class="d020g-8of wm-shine"/><path class="f8drfr17q wm-k"/><path class="ju4d5mtfi wm-a"/><path class="ojl7t4j3i wm-s"/><path class="jgtis7b9v wm-deco"/></g>`,
		"fallback": "withicons-kawaii:flip-horizontal",
	});
}

export default Component;
