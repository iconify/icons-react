import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i6dej00kc.css';
import '../../css/b/bhpcwlu6n.css';
import '../../css/a/ah6nj6bnr.css';
import '../../css/j/jiq0yowaf.css';
import '../../css/g/gn0fixbbw.css';
import '../../css/q/qw2qpkbfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="i6dej00kc wm-k"/><path class="bhpcwlu6n wm-k"/><path class="ah6nj6bnr wm-k"/><path class="jiq0yowaf wm-a"/><path class="gn0fixbbw wm-a"/><path class="qw2qpkbfl wm-a"/></g>`,
		"fallback": "withicons-anime:text-quote",
	});
}

export default Component;
