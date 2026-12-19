import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-qrae1vi.css';
import '../../css/l/l3zj87bnu.css';
import '../../css/h/hrz884biw.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/z/z5wvwhbzp.css';
import '../../css/n/nmj0l5b7i.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGu1cU2dSs" x1="0" x2="0" y1="0" y2="1"><stop class="j-qrae1vi"/><stop offset="1" class="l3zj87bnu"/></linearGradient><linearGradient id="SVGdLL6YbQL" x1="0" x2="0" y1="0" y2="1"><stop class="l3zj87bnu"/><stop offset="1" class="hrz884biw"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGl1NeVd4O"><use href="#SVGQ74gbdxu"/></clipPath><clipPath id="SVG2emXsd9k"><use href="#SVGs1Rj8uEE"/></clipPath><path id="SVGQ74gbdxu" class="z5wvwhbzp"/><path id="SVGs1Rj8uEE" class="nmj0l5b7i"/></defs><g class="fmi-body"><use href="#SVGQ74gbdxu" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGu1cU2dSs)" href="#SVGQ74gbdxu"/><g clip-path="url(#SVGl1NeVd4O)"><use stroke="url(#SVGVEkIfdet)" href="#SVGQ74gbdxu" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGs1Rj8uEE" transform="translate(0 .9)" class="lo4rgt76b"/><use fill="url(#SVGdLL6YbQL)" href="#SVGs1Rj8uEE"/><g clip-path="url(#SVG2emXsd9k)"><use stroke="url(#SVGVEkIfdet)" href="#SVGs1Rj8uEE" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:like",
	});
}

export default Component;
