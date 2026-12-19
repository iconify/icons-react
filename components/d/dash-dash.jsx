import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-qrae1vi.css';
import '../../css/l/l3zj87bnu.css';
import '../../css/h/hrz884biw.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/k/k_p-q-bxo.css';
import '../../css/x/xsnu1-8nb.css';
import '../../css/l/lo4rgt76b.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGu1cU2dSs" x1="0" x2="0" y1="0" y2="1"><stop class="j-qrae1vi"/><stop offset="1" class="l3zj87bnu"/></linearGradient><linearGradient id="SVGdLL6YbQL" x1="0" x2="0" y1="0" y2="1"><stop class="l3zj87bnu"/><stop offset="1" class="hrz884biw"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGB1FfAesF"><use href="#SVGVM1yDG1q"/></clipPath><clipPath id="SVGos1Hgc6O"><use href="#SVGbCdYjcZe"/></clipPath><path id="SVGVM1yDG1q" class="k_p-q-bxo"/><path id="SVGbCdYjcZe" class="xsnu1-8nb"/></defs><g class="fmi-body"><use href="#SVGVM1yDG1q" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGu1cU2dSs)" href="#SVGVM1yDG1q"/><g clip-path="url(#SVGB1FfAesF)"><use stroke="url(#SVGVEkIfdet)" href="#SVGVM1yDG1q" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGbCdYjcZe" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGdLL6YbQL)" href="#SVGbCdYjcZe"/><g clip-path="url(#SVGos1Hgc6O)"><use stroke="url(#SVGVEkIfdet)" href="#SVGbCdYjcZe" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:dash-dash",
	});
}

export default Component;
