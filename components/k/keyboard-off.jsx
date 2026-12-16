import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rs-7_fbce.css';
import '../../css/x/xyl5yqlux.css';
import '../../css/q/q6s1srbar.css';
import '../../css/k/kr-6cpbhb.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="rs-7_fbce"/><path class="wm-shine xyl5yqlux"/><path class="q6s1srbar wm-k"/><path class="kr-6cpbhb wm-a"/><path class="qr4ochb5c wm-s"/></g>`,
		"fallback": "withicons-kawaii:keyboard-off",
	});
}

export default Component;
