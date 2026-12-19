import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zicdxebcx.css';
import '../../css/n/naalzxt1x.css';
import '../../css/l/l3iihjbwy.css';
import '../../css/i/i5r-fq3ly.css';
import '../../css/l/lq8qyrn1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zicdxebcx"/><path class="naalzxt1x"/><path class="l3iihjbwy"/><path class="i5r-fq3ly"/><path class="lq8qyrn1t"/></g>`,
		"fallback": "fmicon:scissor-video-audio-image-broken",
	});
}

export default Component;
