import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n2pec44bz.css';
import '../../css/n/nz-z_xb7u.css';
import '../../css/t/t11adccif.css';
import '../../css/a/agldopbln.css';
import '../../css/l/lfr091b-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n2pec44bz"/><path class="nz-z_xb7u"/><path class="t11adccif"/><path class="agldopbln"/><path class="lfr091b-s"/></g>`,
		"fallback": "kubai-line:piggy-bank",
	});
}

export default Component;
