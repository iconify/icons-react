import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lmtnrdb8h.css';
import '../../css/v/v3ckbxsfa.css';
import '../../css/o/o4voz9bsr.css';
import '../../css/q/qihwms0fk.css';
import '../../css/m/mnazy96fr.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="lmtnrdb8h"/><path class="v3ckbxsfa"/><path class="o4voz9bsr"/><path class="qihwms0fk"/><path class="mnazy96fr"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:headset-ai",
	});
}

export default Component;
