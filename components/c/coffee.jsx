import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f43wat58s.css';
import '../../css/v/vu1xx06sq.css';
import '../../css/r/r3af1abja.css';
import '../../css/s/s1eonwbju.css';
import '../../css/o/ozbl8eboz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f43wat58s"/><path class="vu1xx06sq"/><path class="r3af1abja"/><path class="s1eonwbju"/><path class="ozbl8eboz"/></g>`,
		"fallback": "kubai-line:coffee",
	});
}

export default Component;
