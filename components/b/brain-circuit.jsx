import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/m/m_n5q72bc.css';
import '../../css/z/zm-yfwyrj.css';
import '../../css/i/if2ekvo6o.css';
import '../../css/a/aielin1js.css';
import '../../css/v/v3bzhxbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="m_n5q72bc"/><path class="wm-shine zm-yfwyrj"/><path class="if2ekvo6o wm-k"/><path class="aielin1js wm-a"/><path class="v3bzhxbbh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:brain-circuit",
	});
}

export default Component;
