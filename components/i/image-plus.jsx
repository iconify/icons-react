import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/scwabhiqc.css';
import '../../css/e/evcazmbzf.css';
import '../../css/c/cjeufchxw.css';
import '../../css/n/nhks1fbyb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="scwabhiqc"/><path class="evcazmbzf"/><path class="cjeufchxw"/><path class="nhks1fbyb"/></g>`,
		"fallback": "kubai-line:image-plus",
	});
}

export default Component;
