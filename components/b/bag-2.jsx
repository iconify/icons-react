import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-qrae1vi.css';
import '../../css/l/l3zj87bnu.css';
import '../../css/h/hrz884biw.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/j/j31vdnbrc.css';
import '../../css/m/m3v24cx1c.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGu1cU2dSs" x1="0" x2="0" y1="0" y2="1"><stop class="j-qrae1vi"/><stop offset="1" class="l3zj87bnu"/></linearGradient><linearGradient id="SVGdLL6YbQL" x1="0" x2="0" y1="0" y2="1"><stop class="l3zj87bnu"/><stop offset="1" class="hrz884biw"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGB0uS4bkH"><use href="#SVGG2L0bDdR"/></clipPath><clipPath id="SVGowX5TcqJ"><use href="#SVG4m3YbcYM"/></clipPath><path id="SVGG2L0bDdR" class="j31vdnbrc"/><path id="SVG4m3YbcYM" class="m3v24cx1c"/></defs><g class="fmi-body"><use href="#SVGG2L0bDdR" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGu1cU2dSs)" href="#SVGG2L0bDdR"/><g clip-path="url(#SVGB0uS4bkH)"><use stroke="url(#SVGVEkIfdet)" href="#SVGG2L0bDdR" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVG4m3YbcYM" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGdLL6YbQL)" href="#SVG4m3YbcYM"/><g clip-path="url(#SVGowX5TcqJ)"><use stroke="url(#SVGVEkIfdet)" href="#SVG4m3YbcYM" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:bag-2",
	});
}

export default Component;
