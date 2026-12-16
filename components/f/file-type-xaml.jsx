import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.az5ddbtrx {
  stop-color: var(--svg-color--004695, #004695);
}

.dmp3mslra {
  d: path("m215.2 108l33.6 58l-33.5 58.2l1.8 3l31.6 55l60.9-105.4l2.6-4.6a12.4 12.4 0 0 0 0-12.3l-2.6-4.67l-27.3-47.2l-33.6-58z");
}

.ey5cfuq_s {
  stop-color: var(--svg-color--fefefe, #fefefe);
}

.jkq1btb-j {
  stop-color: var(--svg-color--0078d4, #0078d4);
}

.l59dbobvx {
  stop-color: var(--svg-color--9deaff, #9deaff);
}

.ol7cejbxg {
  stop-color: var(--svg-color--0fafff, #0fafff);
}

.q8ceyfbmo {
  d: path("M249 332H116.3a49.8 49.8 0 0 1-43.14-24.97L7.2 192.7A53.7 53.7 0 0 1 0 166h182.5c0 .8.2 1.8.6 2.46l90.5 157a49.7 49.7 0 0 1-25 6.5z");
}

.s5qzi1_4u {
  d: path("m182.6 50l-33.5 58l-32.5 56a3.7 3.7 0 0 0-.4 2H51h.2c0-2 .6-4 1.7-6a6518 6518 0 0 1 29.87-52.06l28.7-50a17 17 0 0 1 14-8z");
}

.sd5cucc9f {
  d: path("m357.8 192.7l-65.96 114.33a50 50 0 0 1-18.2 18.2l-90.5-156.8a4.5 4.5 0 0 1-.6-2c0-1.3.2-2.3.8-3.2l90.3-156.5a49.7 49.7 0 0 1 18.2 18.3l66 114.3a53.4 53.4 0 0 1 0 53.4");
}

.uvvii31ve {
  d: path("m149 224.2l-32.36-56.36a3.6 3.6 0 0 1-.5-1.6H51.2a12.4 12.4 0 0 0 1.7 6c5.7 9.9 17.63 30.65 29.93 51.96l28.6 49.7a16.6 16.6 0 0 0 14.4 8.3h56.8z");
}

.xfsxv3b1x {
  stop-color: var(--svg-color--3bd5ff, #3bd5ff);
}

.y3_v-xbpr {
  d: path("M248.7.1H116.3A49.8 49.8 0 0 0 73.2 25L7.16 139.3A53 53 0 0 0 0 166h182.5c0-1 .3-2 .8-2.8L273.6 6.8A49.7 49.7 0 0 0 248.7.1");
}

.y85f8kbqd {
  stop-color: var(--svg-color--e6f9fe, #e6f9fe);
}
</style><g transform="translate(2 3.26)scale(.07671)"><path fill="url(#SVGw5Tk1cef)" class="y3_v-xbpr"/><path fill="url(#SVGWuFjFcli)" class="q8ceyfbmo"/><path fill="url(#SVGFJFoNeEu)" class="sd5cucc9f"/><path fill="url(#SVGmSz5ye8C)" class="s5qzi1_4u"/><path fill="url(#SVGusIhfeOS)" class="uvvii31ve"/><path fill="url(#SVGEnunpbOU)" class="dmp3mslra"/><defs><linearGradient id="SVGw5Tk1cef" x1="100" x2="28" y1="8" y2="121" gradientUnits="userSpaceOnUse"><stop class="xfsxv3b1x"/><stop offset="1" class="ol7cejbxg"/></linearGradient><linearGradient id="SVGWuFjFcli" x1="100" x2="87" y1="166" y2="334" href="#SVGw5Tk1cef"><stop class="ol7cejbxg"/><stop offset="1" class="jkq1btb-j"/></linearGradient><linearGradient id="SVGFJFoNeEu" x1="198" x2="460" y1="7" y2="145" href="#SVGw5Tk1cef"><stop class="jkq1btb-j"/><stop offset="1" class="az5ddbtrx"/></linearGradient><linearGradient id="SVGmSz5ye8C" x1="51" x2="167" y1="50" y2="180" href="#SVGw5Tk1cef"><stop class="ey5cfuq_s"/><stop offset="1" class="y85f8kbqd"/></linearGradient><linearGradient id="SVGusIhfeOS" x1="51" x2="150" y1="180" y2="308" href="#SVGw5Tk1cef"><stop class="y85f8kbqd"/><stop offset="1" class="l59dbobvx"/></linearGradient><linearGradient id="SVGEnunpbOU" x1="215" x2="382" y1="50" y2="121" href="#SVGw5Tk1cef"><stop class="l59dbobvx"/><stop offset="1" class="xfsxv3b1x"/></linearGradient></defs></g>`,
		"fallback": "vscode-icons:file-type-xaml",
	});
}

export default Component;
