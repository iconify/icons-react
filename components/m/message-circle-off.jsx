import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nrt2-jb2o.css';
import '../../css/b/b0dzwpbyr.css';
import '../../css/l/lpu2chbdg.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="nrt2-jb2o"/><path class="b0dzwpbyr wm-shine"/><path class="lpu2chbdg wm-k"/><path class="qr4ochb5c wm-s"/></g>`,
		"fallback": "withicons-kawaii:message-circle-off",
	});
}

export default Component;
