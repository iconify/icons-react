import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/csf4wwbbg.css';
import '../../css/h/h4sp_hb7u.css';
import '../../css/s/s9o4lpbap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="csf4wwbbg"/><path class="h4sp_hb7u"/><path class="s9o4lpbap"/></g>`,
		"fallback": "kubai-line:gallery-vertical-end",
	});
}

export default Component;
