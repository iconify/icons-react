import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/g/g8bb4mdgu.css';
import '../../css/x/xxuwh5b6a.css';
import '../../css/l/ldk_grb_o.css';
import '../../css/s/sd_8u2ixz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGOqU1E3xK" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path transform="matrix(.5 0 0 .5 6 6)" class="g8bb4mdgu"/></mask></defs><g mask="url(#SVGOqU1E3xK)"><path class="xxuwh5b6a"/></g><g mask="url(#SVGOqU1E3xK)"><path transform="matrix(.5 0 0 .5 6 6)" class="ldk_grb_o"/></g><path transform="matrix(.5 0 0 .5 6 6)" class="sd_8u2ixz"/></g>`,
		"fallback": "kubai-line:circle-fast-forward",
	});
}

export default Component;
