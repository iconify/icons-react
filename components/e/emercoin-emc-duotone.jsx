import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/k/k473eq9ve.css';
import '../../css/e/e-ycsdbhc.css';
import '../../css/u/uqcsyrbyw.css';
import '../../css/c/cvpu_9tvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="k473eq9ve"/></g><path class="e-ycsdbhc"/><path class="uqcsyrbyw"/><path class="cvpu_9tvn"/></g>`,
		"fallback": "fmicon:emercoin-emc-duotone",
	});
}

export default Component;
