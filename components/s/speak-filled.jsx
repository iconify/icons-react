import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nuad_2llg.css';
import '../../css/o/oufry0boq.css';
import '../../css/y/yf45jzbnw.css';
import '../../css/w/w_crf20ex.css';
import '../../css/m/mq2ipbcij.css';
import '../../css/s/sghkjef1s.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGh31eIdlp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="nuad_2llg"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oufry0boq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yf45jzbnw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w_crf20ex"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mq2ipbcij"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sghkjef1s"/></g></mask><rect mask="url(#SVGh31eIdlp)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:speak-filled",
	});
}

export default Component;
