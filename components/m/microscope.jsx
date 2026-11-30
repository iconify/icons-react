import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/v/vz84p0bnr.css';
import '../../css/y/yd2kgsbqt.css';
import '../../css/s/s9oxd9hxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="asiyx6b6t"/><path class="vz84p0bnr"/><path class="yd2kgsbqt"/><path class="s9oxd9hxx"/></g>`,
		"fallback": "kubai-line:microscope",
	});
}

export default Component;
