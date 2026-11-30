import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/i/i9suvvb0z.css';
import '../../css/m/mrc6keb-j.css';
import '../../css/g/gkq1d3bmj.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="vz90_0bsl"/><path transform="translate(-.664 -.664)scale(1.083)" class="i9suvvb0z"/><path transform="translate(-.664 -.664)scale(1.083)" class="mrc6keb-j"/><path transform="translate(-.664 -.664)scale(1.083)" class="gkq1d3bmj"/></g>`,
		"fallback": "kubai-duotone:rss",
	});
}

export default Component;
