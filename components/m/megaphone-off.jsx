import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/n/n47rxhbmj.css';
import '../../css/j/jjq9-08cf.css';
import '../../css/f/f0fjbcc_c.css';
import '../../css/n/ntq1gpbek.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/j/jal41mb3t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="n47rxhbmj"/><path class="jjq9-08cf wm-shine"/><path class="f0fjbcc_c wm-k"/><path class="ntq1gpbek wm-a"/><path class="qr4ochb5c wm-s"/><path class="jal41mb3t wm-deco"/></g>`,
		"fallback": "withicons-kawaii:megaphone-off",
	});
}

export default Component;
