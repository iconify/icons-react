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
		"content": `<style>.azhmgsmdm {
  d: path("m7.71 24.63l1.96 1.03c0-.25-.2-.55-.45-.69l-1.05-.54c-.26-.14-.46-.04-.46.2m1.37-2.44l.3.64l-.25.5l.22-.02l.27-.38l-.25-.58l.69.39c0 .84-.55 1.21-1.38.78a2.7 2.7 0 0 1-1.38-2.24z");
}

.brk2w74bs {
  d: path("m5.4 21.16l1.35.69c-.24-.45-.38-.67-.64-1.13zm-1.44-.74l1.25.64l-.66-1.13c-.26.18-.38.28-.59.49m4.47 4.36l.5.26l-.05-2.16l-.47-.25z");
}

.f5_fbebcd {
  fill: var(--svg-color--ffe0b2, #ffe0b2);
  d: path("M24.64 10.7c-.12-.09-12.74-6.68-12.74-6.68L7.98 6.04l12.94 6.68h.01l3.79-1.94l-.03-.04z");
}

.g_wx_ux6f {
  d: path("m3.96 22.77l2.8 1.44v-.42c-1.06-.54-1.93-1-2.8-1.43zm1.84.19l.59.31v-1.82l-.59-.3zm-1.53-.78l.55.28v-1.81l-.54-.29z");
}

.k6pec36zx {
  fill: var(--svg-color--b38251, #b38251);
  d: path("M3.24 23.55c.72.47 2.02 1.1 3.34 1.81c3.07 1.66 6.94 3.68 8.87 4.47c.26.1.42.16.6.17c.13 0 .35-.08.35-.08l-.38-13.72c-.02-.72-.32-.96-.6-1.14c-.41-.27-1.32-.68-1.32-.68s-3.18-1.58-6.35-3.25c-1.51-.8-2.78-1.6-4.16-2.27c-.25-.12-.54.03-.54.31v14.06q.01.21.2.32");
}

.kw0-u8bpy {
  fill: var(--svg-color--bf9f85, #bf9f85);
  d: path("M24.7 10.75a102 102 0 0 0-3.78 1.97q.07.09.06.16l-.02.75l-.1 4.2c.16-.09.35.12.5 0c.21-.17.69-.94.76-.96c.09-.03.2 0 .29-.01c.42-.03 1.37-.89 1.57-.93s.84.09.84.09l-.06-4.99c0-.25-.06-.28-.06-.28");
}

.nyekcxbjp {
  fill: var(--svg-color--212121, #212121);
  d: path("M23.16 12.13s-6.67 3.41-6.78 3.7c-.1.29 5.24-2.28 5.86-2.6c.71-.36 6.27-3.34 6.27-3.66c0-.27-5.35 2.56-5.35 2.56");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.qcjneso9d {
  fill: var(--svg-color--212121, #212121);
  opacity: var(--svg-opacity--0-5, 0.5);
}

.r-8fbbk5a {
  fill: var(--svg-color--966239, #966239);
  d: path("m28.6 23.63l-12.17 6.28a.3.3 0 0 1-.43-.26l.02-13.45c0-.12-.04-.4-.08-.52c-.1-.33.13-.46.24-.52l12.07-6.21c.32-.17.7.06.7.42v13.69c0 .24-.13.46-.35.57");
}

.zy6czxbgu {
  fill: var(--svg-color--dea66c, #dea66c);
  d: path("M15.66 2.08L3.39 8.4c-.27.16-.34.4-.34.74l.02.42l12.95 6.64l12.92-6.53l.01-.3s0-.3-.08-.44a1 1 0 0 0-.34-.4a6 6 0 0 0-1.01-.69C20.8 4.05 16.4 2.1 16.4 2.1c-.29-.1-.52-.15-.74-.02");
}
</style><path class="zy6czxbgu"/><path class="k6pec36zx"/><path class="r-8fbbk5a"/><path class="nyekcxbjp"/><g class="qcjneso9d"><path class="g_wx_ux6f"/><path class="brk2w74bs"/><path class="azhmgsmdm"/></g><path class="f5_fbebcd"/><path class="kw0-u8bpy"/>`,
		"fallback": "vscode-icons:file-type-ko",
	});
}

export default Component;
