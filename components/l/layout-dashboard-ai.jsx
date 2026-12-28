import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l2pzadf3f.css';
import '../../css/h/hfij1bbvu.css';
import '../../css/j/j43ucfbne.css';
import '../../css/n/nvq_yqb4u.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l2pzadf3f"/><path class="hfij1bbvu"/><path class="j43ucfbne"/><path class="nvq_yqb4u"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:layout-dashboard-ai",
	});
}

export default Component;
