import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fx3dnwtqk.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/j/jfa3k6blb.css';
import '../../css/x/xnx-b9-5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fx3dnwtqk"/><path class="s-xpyac_b"/><path class="jfa3k6blb"/><path class="xnx-b9-5y"/></g>`,
		"fallback": "kubai-line:database-backup",
	});
}

export default Component;
