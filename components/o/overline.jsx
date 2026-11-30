import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a6yq0qbvt.css';
import '../../css/d/dbkf499tz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a6yq0qbvt"/><path class="dbkf499tz"/></g>`,
		"fallback": "kubai-line:overline",
	});
}

export default Component;
