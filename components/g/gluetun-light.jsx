import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r3bf96bwz.css';
import '../../css/k/kziphybno.css';
import '../../css/n/nc6sz0b6b.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r3bf96bwz"/><path class="kziphybno"/><path class="nc6sz0b6b"/>`,
		"fallback": "selfhst:gluetun-light",
	});
}

export default Component;
