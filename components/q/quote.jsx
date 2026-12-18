import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uewga4hzu.css';
import '../../css/i/i9eogeb0c.css';
import '../../css/a/aylkdmi6y.css';
import '../../css/x/xn2idcb-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uewga4hzu"/><path class="i9eogeb0c"/><path class="aylkdmi6y"/><path class="xn2idcb-p"/></g>`,
		"fallback": "kubai-line:quote",
	});
}

export default Component;
