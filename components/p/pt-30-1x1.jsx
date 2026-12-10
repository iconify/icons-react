import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wa9egbbek.css';
import '../../css/w/wb8i3cc9b.css';
import '../../css/h/hp4-7lr4p.css';
import '../../css/n/njqiplbtq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wa9egbbek"/><path class="wb8i3cc9b"/><path class="hp4-7lr4p"/><path class="njqiplbtq"/>`,
		"fallback": "flag:pt-30-1x1",
	});
}

export default Component;
