import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iqy-9_e9x.css';
import '../../css/w/wbk0-vbry.css';
import '../../css/h/hmm096bwg.css';
import '../../css/n/ndvbo2bpn.css';
import '../../css/x/x_qpfvurz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iqy-9_e9x wm-a"/><path class="wbk0-vbry wm-k"/><path class="hmm096bwg wm-k"/><path class="ndvbo2bpn wm-k"/><path class="wm-k x_qpfvurz"/>`,
		"fallback": "withicons-bauhaus:black-cat",
	});
}

export default Component;
