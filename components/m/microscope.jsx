import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3af1abja.css';
import '../../css/d/dif--jbnv.css';
import '../../css/j/jxrg23dkn.css';
import '../../css/f/ffq7jlb9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r3af1abja"/><path class="dif--jbnv"/><path class="jxrg23dkn"/><path class="ffq7jlb9e"/></g>`,
		"fallback": "kubai-line:microscope",
	});
}

export default Component;
