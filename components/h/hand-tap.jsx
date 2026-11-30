import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/swh7grb4c.css';
import '../../css/z/zn1e3wbmn.css';
import '../../css/z/zfw9i4bqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="swh7grb4c"/><path class="zn1e3wbmn"/><path class="zfw9i4bqy"/></g>`,
		"fallback": "kubai-line:hand-tap",
	});
}

export default Component;
