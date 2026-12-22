import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y8ppixbeg.css';
import '../../css/o/omi4i4cer.css';
import '../../css/c/cwv-4hrgy.css';
import '../../css/n/nhqz_mbya.css';
import '../../css/k/khig-gbez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="y8ppixbeg"/><path class="omi4i4cer"/><path class="cwv-4hrgy"/><path class="nhqz_mbya"/><path class="khig-gbez"/></g>`,
		"fallback": "lucide-extended:file-clock-duotone",
	});
}

export default Component;
