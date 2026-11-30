import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v_ym74azw.css';
import '../../css/d/dxl6awb0a.css';
import '../../css/h/h4v232b-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v_ym74azw"/><path class="dxl6awb0a"/><path class="h4v232b-e"/></g>`,
		"fallback": "kubai-line:fold-vertical",
	});
}

export default Component;
