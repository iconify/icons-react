import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jl6x3gb1o.css';
import '../../css/b/bwtkhqg7r.css';
import '../../css/u/uzmaekbbn.css';
import '../../css/t/ttq-ynbiq.css';
import '../../css/u/uc_5--b6o.css';
import '../../css/i/iaye2bj4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jl6x3gb1o wm-shadow"/><path class="bwtkhqg7r wm-k"/><path class="uzmaekbbn wm-k"/><path class="ttq-ynbiq wm-a"/><path class="uc_5--b6o wm-a"/><path class="iaye2bj4g wm-k"/>`,
		"fallback": "withicons-pastel:drafting-compass",
	});
}

export default Component;
