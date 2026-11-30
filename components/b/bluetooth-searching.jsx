import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/auujndddq.css';
import '../../css/u/u7o82fdst.css';
import '../../css/l/lqdiz9buf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="auujndddq"/><path class="u7o82fdst"/><path class="lqdiz9buf"/></g>`,
		"fallback": "kubai-line:bluetooth-searching",
	});
}

export default Component;
