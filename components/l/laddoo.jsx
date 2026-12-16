import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fdb8whofd.css';
import '../../css/b/bly4y08xb.css';
import '../../css/x/x7p52bcrf.css';
import '../../css/b/bm_sh5b8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fdb8whofd wm-k"/><path class="bly4y08xb wm-k"/><path class="wm-k x7p52bcrf"/><path class="bm_sh5b8e wm-k"/>`,
		"fallback": "withicons-bauhaus:laddoo",
	});
}

export default Component;
