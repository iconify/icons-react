import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vpvcczq8a.css';
import '../../css/j/jtbbcksnj.css';
import '../../css/l/lm6pm0b8y.css';
import '../../css/m/md-xipb2i.css';
import '../../css/x/x8fq0ozzp.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vpvcczq8a"/><path class="jtbbcksnj"/><path class="lm6pm0b8y"/><path class="md-xipb2i"/><path class="x8fq0ozzp"/>`,
		"fallback": "flag:no-4x3",
	});
}

export default Component;
