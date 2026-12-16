import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pg951xntp.css';
import '../../css/u/uzir_jbad.css';
import '../../css/l/lr1ttdeml.css';
import '../../css/l/l1_uzqoni.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="pg951xntp"/><path class="uzir_jbad wm-shine"/><path class="lr1ttdeml wm-k"/><path class="l1_uzqoni wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:motorcycle",
	});
}

export default Component;
