import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/sskdww_ro.css';
import '../../css/t/tz67ekbzk.css';
import '../../css/c/c2u955b0g.css';
import '../../css/y/yachlqbih.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG6WilJeQw" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="sskdww_ro"/></mask></defs><g mask="url(#SVG6WilJeQw)" transform="translate(-.664 -.664)scale(1.083)"><path class="tz67ekbzk"/></g><g mask="url(#SVG6WilJeQw)" transform="translate(-.664 -.664)scale(1.083)"><path class="c2u955b0g"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="yachlqbih"/></g>`,
		"fallback": "kubai-duotone:chart-candlestick",
	});
}

export default Component;
