import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/b/bvi3uew0w.css';
import '../../css/n/nv1u3oyjh.css';
import '../../css/q/qvyeof91g.css';
import '../../css/b/b1ea-uaxe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="bvi3uew0w"/><path class="nv1u3oyjh"/><path class="qvyeof91g"/><path class="b1ea-uaxe"/></g>`,
		"fallback": "fmicon:windows-bulk",
	});
}

export default Component;
