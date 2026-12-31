import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/g/g_iyx94qa.css';
import '../../css/q/qph27c_hk.css';
import '../../css/p/psh7z-brw.css';
import '../../css/e/ecg3hqbgc.css';
import '../../css/g/gewsk7w2o.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="g_iyx94qa"/><path class="qph27c_hk"/><path class="psh7z-brw"/><path class="ecg3hqbgc"/><circle class="gewsk7w2o"/></g>`,
		"fallback": "circle-flags:collective-security-treaty-organization",
	});
}

export default Component;
